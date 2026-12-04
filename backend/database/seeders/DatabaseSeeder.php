<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Categoria;
use App\Models\TipoDeProducao;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        
        User::firstOrCreate(
            ['email' => 'admin@sistemacolherfacil.com'], 
            [
                'nome' => 'Administrador',
                'password' => Hash::make('password123'), 
                'tipo_usuario' => 'admin', 
                'telefone' => '54999999999',
                'nome_propriedade' => 'Matriz',
                'email_verified_at' => now(),
            ]
        );

        
        User::factory(10)->create();

        $categorias = [
            'Frutas' => 'Frutas frescas da estação, como maçã, uva, laranja e morango.',
            'Verduras' => 'Folhas e hortaliças, como alface, couve, rúcula e espinafre.',
            'Legumes' => 'Legumes, raízes e tubérculos, como cenoura, abobrinha, beterraba e batata.',
            'Laticínios' => 'Leite e derivados, como queijo, iogurte, nata e manteiga.',
            'Orgânicos' => 'Alimentos produzidos sem agrotóxicos nem fertilizantes sintéticos.',
        ];

        foreach ($categorias as $nome => $descricao) {
            Categoria::updateOrCreate(['nome' => $nome], ['descricao' => $descricao]);
        }

        $tiposDeProducao = [
            'Convencional' => 'Cultivo ou criação com técnicas tradicionais de mercado, com uso permitido de insumos químicos.',
            'Orgânico' => 'Produção sem agrotóxicos sintéticos, fertilizantes químicos ou transgênicos.',
            'Agroecológico' => 'Produção que integra o cultivo ao ecossistema, valorizando a biodiversidade e os recursos locais.',
            'Hidropônico' => 'Cultivo sem solo, com as raízes alimentadas por água com nutrientes.',
        ];

        foreach ($tiposDeProducao as $nome => $descricao) {
            TipoDeProducao::updateOrCreate(['nome' => $nome], ['descricao' => $descricao]);
        }
    }
}